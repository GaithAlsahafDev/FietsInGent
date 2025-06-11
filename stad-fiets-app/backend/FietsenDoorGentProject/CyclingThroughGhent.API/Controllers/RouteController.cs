using CyclingThroughGhent.Contracts.Projecten;
using CyclingThroughGhent.Contracts.Route;
using CyclingThroughGhent.Contracts.Routes;
using CyclingThroughGhent.Services.Interfaces;
using FietsenDCyclingThroughGhent.Contracts.Routes;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CyclingThroughGhent.API.Controllers
{
    [Route("api/routes")]
    [ApiController]
    public class RouteController(IRouteService service) : ControllerBase
    {
        [HttpGet]
        public ActionResult<IEnumerable<RouteResponseContract>> GetAll()
        {
            var result = service.GetAll();
            return Ok(result);
        }

        [HttpGet("{id}")]
        public ActionResult<RouteResponseContract> Get([FromRoute] int id)
        {
            var route = service.GetById(id);
            if (route is null) return NotFound();
            return Ok(route);
        }

        [HttpPost]
        public ActionResult Create(
            [FromBody] RouteRequestContract routeRequestContract)
        {
            service.Create(routeRequestContract);
            return Ok();
        }

        [HttpPut("{id}")]
        public ActionResult Update([FromBody] RouteRequestContract route, [FromRoute] int id)
        {
            service.Update(id, route);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public ActionResult Delete([FromRoute] int id)
        {
            service.Delete(id);
            return NoContent();
        }
        // Door Intesar
        // Om de data van alle routes op de homepage op te halen.
        [HttpGet("homepage")]
        public async Task<ActionResult<List<RouteHomePageResponseContract>>> GetAllForHomePage()
        {
            var result = await service.GetAllForHomePageAsync();
            return Ok(result);
        }
        //talha
        // Om de routegeschiedenis van een gebruiker op te halen.
        [HttpGet("user/{userId}/history")]
        public async Task<IActionResult> GetUserRouteHistory(int userId) {
            var routeHistory = await service.GetUserRouteHistory(userId);
            return Ok(routeHistory);
        }


    }
}
