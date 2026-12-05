CREATE TABLE volumes
(
    id            BIGSERIAL PRIMARY KEY,
    series_id     BIGINT  NOT NULL REFERENCES series (id) ON DELETE CASCADE,
    volume_number INT     NOT NULL CHECK ( volume_number >= 1 ),
    owned         BOOLEAN NOT NULL DEFAULT false,
    is_read       BOOLEAN NOT NULL DEFAULT false,
    CONSTRAINT uq_series_volume UNIQUE (series_id, volume_number)
);

CREATE INDEX idx_volume_series_id ON volumes(series_id);

