using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Contracts.Projecten
{
    public class ProjectResponseContract
    {
        public int ProjectId { get; set; }

        public required string Name { get; set; } = null!;

        public required decimal GpsLatitude { get; set; }

        public required decimal GpsLongitude { get; set; }
        public string AdressAsString { get; set; }

        public required string Description { get; set; } = null!;

        public required string SiteType { get; set; } = null!;

        public decimal? EntryFee { get; set; }

        public required string Accessibility { get; set; } = null!;

        public string? PhotoUrl { get; set; }

    }
}
