using CyclingThroughGhent.Contracts.VisitedLocation;
using CyclingThroughGhent.Persistence;
using CyclingThroughGhent.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CyclingThroughGhent.Services
{
    public class CyclingTripService(CyclingThroughGhentContext context) : ICyclingTripService
    {
        public CyclingTripResponseContract Create(CyclingTripRequestContract request)
        {
            var entity = new CyclingTrip()
            {
                Date = request.Date,
                Time = request.Time,
                NumberOfPeople = request.NumberOfPeople,
                Feedback = request.Feedback,
                RouteId = request.RouteId,
                UserId = request.UserId,
            };


            foreach (var visitedLocationId in request.VisitedLocationIds)
            {
                var visitedLocation = new VisitedLocation()
                {
                    ProjectId = visitedLocationId,
                };
                entity.VisitedLocations.Add(visitedLocation);
            }

            context.CyclingTrips.Add(entity);

            context.SaveChanges();
            return MapToContract(entity);
        }

        public void Delete(int id)
        {
            var entity = context.CyclingTrips.Find(id);
            if (entity is null) return;
            context.CyclingTrips.Remove(entity);
            context.SaveChanges();
        }

        public List<CyclingTripResponseContract> GetAll()
        {
            return context.CyclingTrips
                .Include(x => x.VisitedLocations)
                .ToList()
                .Select(c => MapToContract(c))
                .ToList();
        }

        public CyclingTripResponseContract? GetById(int id)
        {
            var entity = context.CyclingTrips.Include(x=>x.VisitedLocations).FirstOrDefault(x => x.CyclingTripId == id);
            return entity is null ? null : MapToContract(entity);
        }

        public void Update(int id, CyclingTripRequestContract contract)
        {
            throw new NotImplementedException();
        }

        private static CyclingTripResponseContract MapToContract(CyclingTrip entity)
        {
            return new CyclingTripResponseContract()
            {
                CyclingTripId = entity.CyclingTripId,
                Date = entity.Date,
                NumberOfPeople = entity.NumberOfPeople,
                Feedback = entity.Feedback,
                RouteId = entity.RouteId,
                UserId = entity.UserId,
                VisitedLocationIds = entity.VisitedLocations.Select(v => v.ProjectId).ToList(),
                Time = entity.Time,
            };
        }
    }
}
