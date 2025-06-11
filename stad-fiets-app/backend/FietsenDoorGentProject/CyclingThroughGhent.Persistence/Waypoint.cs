using System;
using System.Collections.Generic;

namespace CyclingThroughGhent.Persistence;

public partial class Waypoint
{
    public int WaypointId { get; set; }

    public int RouteId { get; set; }

    public decimal GpsLatitude { get; set; }

    public decimal GpsLongitude { get; set; }

    public int Sequence { get; set; }

    public virtual Route Route { get; set; } = null!;

    public string? Description { get; set; }

}
