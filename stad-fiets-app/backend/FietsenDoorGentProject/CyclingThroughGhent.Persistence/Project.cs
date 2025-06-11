using System;
using System.Collections.Generic;

namespace CyclingThroughGhent.Persistence;

public partial class Project
{
    public int ProjectId { get; set; }

    public string Name { get; set; } = null!;

    public decimal GpsLatitude { get; set; }

    public decimal GpsLongitude { get; set; }

    public string Description { get; set; } = null!;

    public string SiteType { get; set; } = null!;

    public decimal? EntryFee { get; set; }

    public string Accessibility { get; set; } = null!;

    public bool? Active { get; set; }

    public string? PhotoUrl { get; set; }

    public string AdressAsString { get; set; }

    public virtual ICollection<RouteProject> RouteProjects { get; set; } = new List<RouteProject>();

    public virtual ICollection<VisitedLocation> VisitedLocations { get; set; } = new List<VisitedLocation>();
}
