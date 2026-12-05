package com.mangatracker.entity;

import jakarta.persistence.*;
import lombok.*;

/*      Volume Entity - maps to sql

        id                  - pk
        series_id           - fk to series
        volume_number       - Number of volumes
        owned               - If the volume is owned
        is_read             - If the volume has been read

        @Entity             - marked as a JPA db entity
        @Id                 - primary key
        @GeneratedValue     - auto increment db assigned value
        @ManyToOne          - many volumes belong to one series
        @JoinColumn         - foreign key db column
        @Column             - db column
 */

@Entity
@Table(name = "volumes")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Volume {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "series_id", nullable = false)
    private Series series;

    @Column(name = "volume_number", nullable = false)
    private Integer volumeNumber;

    @Column(nullable = false)
    private boolean owned;

    @Column(name = "is_read", nullable = false)
    private boolean read;
}
