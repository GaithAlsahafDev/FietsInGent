using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Contracts.Projecten
{
    public class ProjectRequestContract
    {
        [MaxLength(100)]
        public required string Name { get; set; } = null!;
        public required decimal GpsLatitude { get; set; }
        public required decimal GpsLongitude { get; set; }
        [MaxLength(500)]
        public required string Description { get; set; } = null!;
        public string AdressAsString { get; set; }

        public required string SiteType { get; set; } = null!;
        public decimal? EntryFee { get; set; }
        public required string Accessibility { get; set; } = null!;
        public bool? Active { get; set; }
    }
}
