using System;

namespace CyclingThroughGhent.Contracts.Route;

public class RouteHomePageResponseContract
{
    public int RouteId { get; set; }
    public string Name { get; set; }
    public float Distance { get; set; }
    public int Duration { get; set; }
    public string Copyright { get; set; }
    public List<ProjectLocationDto> Projects { get; set; } = new();
    public List<WaypointDto> Waypoints { get; set; } = new();
}

public class ProjectLocationDto
{
    public int ProjectId { get; set; }
    public string Name { get; set; }
    public decimal GPS_Latitude { get; set; }
    public decimal GPS_Longitude { get; set; }
}

public class WaypointDto
{
    public decimal GPS_Latitude { get; set; }
    public decimal GPS_Longitude { get; set; }
    public int? Sequence { get; set; }
}
