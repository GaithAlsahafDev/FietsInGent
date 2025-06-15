using CyclingThroughGhent.Contracts.Projecten;
using CyclingThroughGhent.Contracts.Route;
using CyclingThroughGhent.Contracts.Routes;
using CyclingThroughGhent.Persistence;
using CyclingThroughGhent.Services.Interfaces;
using FietsenDCyclingThroughGhent.Contracts.Routes;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Services
{
    public class RouteService(CyclingThroughGhentContext context) : IRouteService
    {
        public void Create(RouteRequestContract request)
        {
            var entity = new Route()
            {
                Name = request.Name,
                Active = true,
                Description = request.Description,
                Distance = request.Distance,
                Duration = request.Duration,
                Copyright = request.Copyright,
                CreatedDate = DateTime.Now,
                Waypoints = request.Waypoints.Select(o => new Waypoint()
                {
                    Description = o.Instruction,
                    GpsLatitude = o.GpsLatitude,
                    GpsLongitude = o.GpsLongitude,
                    Sequence = o.Sequence
                }).ToList(),
                RouteProjects = request.Projects.Select(o => new RouteProject()
                {
                    ProjectId = o.ProjectId,
                    Sequence = o.Sequence

                }).ToList()
            };

            context.Routes.Add(entity);
            context.SaveChanges();
        }

        public void Delete(int id)
        {
            //check bij delete of active false komt te staan 
            var entity = context.Routes.Find(id);
            if (entity is null) return;
            entity.Active = false;
            context.SaveChanges();
        }

        public List<RouteResponseContract> GetAll()
        {
            var entities = context.Routes
                .Where(o => o.Active == true)
                .Include(o => o.Waypoints)
                .Include(o => o.RouteProjects)
                .ThenInclude(o => o.Project);

            return entities.ToList().Select(c => MapToContract(c)).ToList();
        }

        public RouteResponseContract? GetById(int id)
        {
            var entity = context.Routes
                .Include(o => o.Waypoints)
                .Include(o => o.RouteProjects)
                .ThenInclude(o => o.Project)
                .SingleOrDefault(o => o.RouteId == id);
            return entity is null ? null : MapToContract(entity);
        }

        public void Update(int id, RouteRequestContract contract)
        {
            var entity = context.Routes.Find(id);

            if (entity is null)
                throw new Exception("Route bestaat niet.");

            entity.Name = contract.Name;
            entity.Description = contract.Description;
            entity.Distance = contract.Distance;
            entity.Duration = contract.Duration;
            entity.Copyright = contract.Copyright;
            entity.Waypoints = contract.Waypoints.Select(o => new Waypoint()
            {
                Description = o.Instruction,
                GpsLatitude = o.GpsLatitude,
                GpsLongitude = o.GpsLongitude,
                Sequence = o.Sequence
            }).ToList();
            entity.RouteProjects = contract.Projects.Select(o => new RouteProject()
            {
                ProjectId = o.ProjectId,
                Sequence = o.Sequence

            }).ToList();

            context.Routes.Update(entity);
            context.SaveChanges();
        }

        private static RouteResponseContract MapToContract(Route entity)
        {
            return new RouteResponseContract()
            {
                RouteId = entity.RouteId,
                Name = entity.Name,
                Distance = entity.Distance,
                Copyright = entity.Copyright,
                Description = entity.Description,
                Duration = entity.Duration,
                Projects = entity.RouteProjects.Select(o => new RouteProjectResponseContract()
                {
                    ProjectId = o.ProjectId,
                    Sequence = o.Sequence,
                    Name = o.Project.Name,
                    GpsLatitude = o.Project.GpsLatitude,
                    GpsLongitude = o.Project.GpsLongitude,
                    Description = o.Project.Description,
                    SiteType = o.Project.SiteType,
                    EntryFee = o.Project.EntryFee,
                    Accessibility = o.Project.Accessibility,
                    PhotoUrl = o.Project.PhotoUrl,
                    AdressAsString = o.Project.AdressAsString
                }).ToList(),
                Waypoints = entity.Waypoints.Select(o => new RouteWaypointResponseContract()
                {
                    GpsLatitude = o.GpsLatitude,
                    GpsLongitude = o.GpsLongitude,
                    Sequence = o.Sequence,
                    Description = o.Description
                }).ToList()

            };
        }
        public async Task<List<RouteHomePageResponseContract>> GetAllForHomePageAsync()
        {
            var routes = await context.Routes
                .Where(r => r.Active == true)
                .Include(r => r.RouteProjects)
                    .ThenInclude(rp => rp.Project)
                .Include(r => r.Waypoints)
                .ToListAsync();

            var result = routes.Select(route => new RouteHomePageResponseContract
            {
                RouteId = route.RouteId,
                Name = route.Name,
                Distance = route.Distance,
                Duration = route.Duration,
                Copyright = route.Copyright,
                Projects = route.RouteProjects
                    .OrderBy(rp => rp.Sequence)
                    .Select(rp => new ProjectLocationDto
                    {
                        ProjectId = rp.Project.ProjectId,
                        Name = rp.Project.Name,
                        GPS_Latitude = rp.Project.GpsLatitude,
                        GPS_Longitude = rp.Project.GpsLongitude
                    }).ToList(),
                Waypoints = route.Waypoints
                    .OrderBy(wp => wp.Sequence)
                    .Select(wp => new WaypointDto
                    {
                        GPS_Latitude = wp.GpsLatitude,
                        GPS_Longitude = wp.GpsLongitude,
                        Sequence = wp.Sequence
                    }).ToList()
            }).ToList();

            return result;
        }

        //talha history
        public async Task<List<UserRouteHistoryResponseContract>> GetUserRouteHistory(int userId)
{
    var cyclingTrips = await context.CyclingTrips
        
        .Include(ct => ct.Route)
        // BELANGRIJKE WIJZIGING: In plaats van alle projecten op de route,
        // halen we nu de BEZOCHTE LOCATIES (VisitedLocations) en de bijbehorende projectinformatie voor deze trip op.
        .Include(ct => ct.VisitedLocations)
            .ThenInclude(vl => vl.Project)
        .Where(ct => ct.UserId == userId)
        .ToListAsync();

    return cyclingTrips.Select(ct => new UserRouteHistoryResponseContract
    {
        RouteId = ct.Route.RouteId,
        Name = ct.Route.Name,
        Distance = ct.Route.Distance,
        Description = ct.Route.Description,
        Date = ct.Date,
        Time = ct.Time.ToTimeSpan(),
        Details = new RouteDetails
        {
            Locaties = ct.VisitedLocations
                         .Select(vl => vl.Project.Name)
                         .ToList(),

            AantalPersonen = ct.NumberOfPeople,
            Duur = ct.Route.Duration,
            Toegankelijkheid = string.Join(
                ", ",
                ct.VisitedLocations
                  .Select(vl => vl.Project.Accessibility)
                  .Distinct()
            )
        }
    }).ToList();
}


    }
}
