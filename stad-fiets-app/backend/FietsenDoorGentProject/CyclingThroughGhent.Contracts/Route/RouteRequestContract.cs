using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace FietsenDCyclingThroughGhent.Contracts.Routes
{
    public class RouteRequestContract
    {
        public string Name { get; set; } = null!;
        public string? Description { get; set; }
        public float Distance { get; set; }
        public int Duration { get; set; }
        public string Copyright { get; set; }
        public List<RouteWaypointRequestContract> Waypoints { get; set; } = new List<RouteWaypointRequestContract>();
        public List<RouteProjectRequestContract> Projects { get; set; } = new List<RouteProjectRequestContract>();
    }

    public class RouteWaypointRequestContract
    {
        public decimal GpsLatitude { get; set; }
        public decimal GpsLongitude { get; set; }
        public int Sequence { get; set; }

        [JsonPropertyName("description")]
        public string Instruction { get; set; }

    }

    public class RouteProjectRequestContract
    {
        public int ProjectId { get; set; }
        public int Sequence { get; set; }
    }
}
