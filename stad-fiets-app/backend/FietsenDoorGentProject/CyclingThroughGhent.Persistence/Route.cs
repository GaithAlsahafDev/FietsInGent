using System;
using System.Collections.Generic;

namespace CyclingThroughGhent.Persistence;

public partial class Route
{
    public int RouteId { get; set; }

    public string Name { get; set; } = null!;

    public float Distance { get; set; }

    public int Duration { get; set; }

    public string Copyright { get; set; }

    public string? Description { get; set; }

    public DateTime CreatedDate { get; set; }

    public bool? Active { get; set; }

    public virtual ICollection<CyclingTrip> CyclingTrips { get; set; } = new List<CyclingTrip>();

    public virtual ICollection<RouteProject> RouteProjects { get; set; } = new List<RouteProject>();

    public virtual ICollection<Waypoint> Waypoints { get; set; } = new List<Waypoint>();
}
