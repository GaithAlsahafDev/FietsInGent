using CyclingThroughGhent.Contracts.Route;
using CyclingThroughGhent.Contracts.Routes;
using FietsenDCyclingThroughGhent.Contracts.Routes;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Services.Interfaces
{
    public interface IRouteService
    {
        RouteResponseContract? GetById(int id);
        void Delete(int id);
        List<RouteResponseContract> GetAll();
        void Create(RouteRequestContract request);
        void Update(int id, RouteRequestContract contract);
        Task<List<RouteHomePageResponseContract>> GetAllForHomePageAsync();
        Task<List<UserRouteHistoryResponseContract>> GetUserRouteHistory(int userId);



    }
}

