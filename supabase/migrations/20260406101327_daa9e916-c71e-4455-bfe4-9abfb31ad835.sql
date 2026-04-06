
CREATE OR REPLACE FUNCTION public.place_bet(
  _match_id uuid,
  _match_event text,
  _selection text,
  _bet_type text,
  _odds numeric,
  _stake numeric
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _profile_id uuid;
  _current_balance numeric;
  _liability numeric;
  _bet_id uuid;
  _new_balance numeric;
BEGIN
  -- Get profile id
  SELECT id, balance INTO _profile_id, _current_balance
  FROM public.profiles
  WHERE user_id = auth.uid();

  IF _profile_id IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Profile not found');
  END IF;

  -- Validate stake
  IF _stake <= 0 THEN
    RETURN jsonb_build_object('success', false, 'error', 'Stake must be greater than 0');
  END IF;

  -- Calculate liability (for back = stake, for lay = stake * (odds - 1))
  IF _bet_type = 'lay' THEN
    _liability := _stake * (_odds - 1);
  ELSE
    _liability := _stake;
  END IF;

  -- Check balance
  IF _current_balance < _liability THEN
    RETURN jsonb_build_object('success', false, 'error', 'Insufficient balance');
  END IF;

  -- Deduct balance
  _new_balance := _current_balance - _liability;
  UPDATE public.profiles SET balance = _new_balance, updated_at = now() WHERE id = _profile_id;

  -- Insert bet
  INSERT INTO public.bets (id, profile_id, match_event, selection, bet_type, odds, stake, result, profit)
  VALUES (gen_random_uuid(), _profile_id, _match_event, _selection, _bet_type, _odds, _stake, 'pending', 0)
  RETURNING id INTO _bet_id;

  -- Insert transaction
  INSERT INTO public.transactions (profile_id, type, description, debit, credit, balance)
  VALUES (_profile_id, 'bet', 'Bet placed: ' || _bet_type || ' ' || _selection || ' @ ' || _odds, _liability, 0, _new_balance);

  RETURN jsonb_build_object('success', true, 'bet_id', _bet_id, 'new_balance', _new_balance);
END;
$$;
