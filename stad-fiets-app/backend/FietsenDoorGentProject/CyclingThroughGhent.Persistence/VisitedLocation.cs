using System;
using System.Collections.Generic;

namespace CyclingThroughGhent.Persistence;

public partial class VisitedLocation
{
    public int VisitedLocationId { get; set; }

    public int CyclingTripId { get; set; }

    public int ProjectId { get; set; }

    public virtual CyclingTrip CyclingTrip { get; set; } = null!;

    public virtual Project Project { get; set; } = null!;
}
