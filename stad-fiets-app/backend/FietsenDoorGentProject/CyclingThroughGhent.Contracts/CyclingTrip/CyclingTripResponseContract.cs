using CyclingThroughGhent.Persistence;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Contracts.VisitedLocation
{
    public class CyclingTripResponseContract
    {
        public int CyclingTripId { get; set; }

       

        public DateTime Date { get; set; }

        public int NumberOfPeople { get; set; }

        public TimeOnly Time { get; set; }

        public string? Feedback { get; set; }

        
        public int UserId { get; set; }

        public int RouteId { get; set; }

        public List<int> VisitedLocationIds { get; set; } = new List<int>();
    }
}
