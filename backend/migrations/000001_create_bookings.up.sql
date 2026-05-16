CREATE TABLE IF NOT EXISTS bookings (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(50)  NOT NULL,
    phone       VARCHAR(20)  NOT NULL,
    email       VARCHAR(100) NOT NULL,
    visit_date  DATE         NOT NULL,
    child_age   SMALLINT     NOT NULL CHECK (child_age >= 2 AND child_age <= 6),
    message     TEXT,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
