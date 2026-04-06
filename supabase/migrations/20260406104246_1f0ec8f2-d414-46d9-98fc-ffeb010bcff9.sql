
-- Add match_result column to live_matches
ALTER TABLE public.live_matches ADD COLUMN IF NOT EXISTS match_result text DEFAULT NULL;

-- Create settle_match function
CREATE OR REPLACE FUNCTION public.settle_match(_match_id uuid, _winning_selection text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  _match record;
  _bet record;
  _settled_count int := 0;
  _match_event_name text;
  _credit_amount numeric;
  _profit numeric;
  _new_balance numeric;
  _result text;
BEGIN
  -- Only admins can settle
  IF NOT is_admin() THEN
    RETURN jsonb_build_object('success', false, 'error', 'Unauthorized');
  END IF;

  -- Get match
  SELECT * INTO _match FROM public.live_matches WHERE id = _match_id;
  IF _match IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Match not found');
  END IF;

  -- Build match event name (same format used when placing bets)
  _match_event_name := _match.team1 || ' vs ' || _match.team2;

  -- Update match result
  UPDATE public.live_matches 
  SET match_result = _winning_selection, status = 'completed', is_live = false
  WHERE id = _match_id;

  -- Settle all pending bets for this match
  FOR _bet IN 
    SELECT b.*, p.balance as current_balance
    FROM public.bets b
    JOIN public.profiles p ON p.id = b.profile_id
    WHERE b.match_event = _match_event_name
    AND b.result = 'pending'
  LOOP
    IF _bet.bet_type = 'back' THEN
      IF _bet.selection = _winning_selection THEN
        -- Back bet won: profit = stake * (odds - 1), credit = stake * odds
        _profit := _bet.stake * (_bet.odds - 1);
        _credit_amount := _bet.stake * _bet.odds;
        _result := 'won';
      ELSE
        -- Back bet lost: already deducted
        _profit := -_bet.stake;
        _credit_amount := 0;
        _result := 'lost';
      END IF;
    ELSIF _bet.bet_type = 'lay' THEN
      IF _bet.selection = _winning_selection THEN
        -- Lay bet lost: selection won, layer loses liability (already deducted)
        _profit := -(_bet.stake * (_bet.odds - 1));
        _credit_amount := 0;
        _result := 'lost';
      ELSE
        -- Lay bet won: selection lost, layer wins stake
        _profit := _bet.stake;
        _credit_amount := _bet.stake * _bet.odds; -- return liability + profit
        _result := 'won';
      END IF;
    END IF;

    -- Update bet
    UPDATE public.bets SET result = _result, profit = _profit WHERE id = _bet.id;

    -- Credit winnings if any
    IF _credit_amount > 0 THEN
      _new_balance := _bet.current_balance + _credit_amount;
      UPDATE public.profiles SET balance = _new_balance, updated_at = now() WHERE id = _bet.profile_id;

      INSERT INTO public.transactions (profile_id, type, description, debit, credit, balance)
      VALUES (_bet.profile_id, 'settlement', 
        'Settlement: ' || _bet.bet_type || ' ' || _bet.selection || ' @ ' || _bet.odds || ' - ' || upper(_result),
        0, _credit_amount, _new_balance);
    ELSE
      -- Record loss transaction
      INSERT INTO public.transactions (profile_id, type, description, debit, credit, balance)
      VALUES (_bet.profile_id, 'settlement',
        'Settlement: ' || _bet.bet_type || ' ' || _bet.selection || ' @ ' || _bet.odds || ' - LOST',
        0, 0, _bet.current_balance);
    END IF;

    _settled_count := _settled_count + 1;
  END LOOP;

  RETURN jsonb_build_object('success', true, 'settled_count', _settled_count, 'winner', _winning_selection);
END;
$$;
