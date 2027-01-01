-- No-op marker. It changes nothing. Its only purpose is to make the managed
-- migration runner apply the pending, already committed
-- 0001_senior_packaging_setup_revisions migration exactly once.
SELECT 1;