using CyclingThroughGhent.Persistence;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Contracts.Routes
{
    public class RouteResponseContract
    {
        //todo response van route aanpassen bij getAll + overal niet enkel id meegeven, maar alle info
        public int RouteId { get; set; }

        public string Name { get; set; } = null!;

        public float Distance { get; set; }
        public string Copyright { get; set; } = null!;

        public int Duration { get; set; }

        public string? Description { get; set; }

        public List<RouteProjectResponseContract> Projects { get; set; } = new List<RouteProjectResponseContract>();

        public List<RouteWaypointResponseContract> Waypoints { get; set; } = new List<RouteWaypointResponseContract>();

    }

    public class RouteProjectResponseContract
    {
        public int ProjectId { get; set; }
        public int Sequence { get; set; }
        public string Name { get; set; } = null!;

        public decimal GpsLatitude { get; set; }

        public decimal GpsLongitude { get; set; }

        public string Description { get; set; } = null!;

        public string SiteType { get; set; } = null!;

        public decimal? EntryFee { get; set; }

        public string Accessibility { get; set; } = null!;

        public string? PhotoUrl { get; set; }

        public string AdressAsString { get; set; }

    }

    public class RouteWaypointResponseContract
    {
        public decimal GpsLatitude { get; set; }
        public decimal GpsLongitude { get; set; }
        public int Sequence { get; set; }
        public string? Description { get; set; }

    }

    public class UserRouteHistoryResponseContract {
        public int RouteId { get; set; }
        public string Name { get; set; } = null!;
        public float Distance { get; set; }
        public string? Description { get; set; }
        public DateTime Date { get; set; }
         public TimeSpan Time { get; set; }
        public RouteDetails Details { get; set; } = new();
    }

    public class RouteDetails {
        public List<string> Locaties { get; set; } = new();
        public int AantalPersonen { get; set; }
        public int Duur { get; set; } // in minuten
        public string Toegankelijkheid { get; set; } = string.Empty;
    }
}
