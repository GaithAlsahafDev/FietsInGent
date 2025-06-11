using CyclingThroughGhent.Contracts.Projecten;
using CyclingThroughGhent.Contracts.VisitedLocation;
using CyclingThroughGhent.Persistence;
using CyclingThroughGhent.Services.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CyclingThroughGhent.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CyclingTripController(ICyclingTripService service) : ControllerBase
    {
        [HttpGet]
        public ActionResult<IEnumerable<CyclingTripResponseContract>> GetAll()
        {
            return Ok(service.GetAll());
        }

        [HttpGet("{id}")]
        public ActionResult<CyclingTripResponseContract> Get([FromRoute] int id)
        {
            var cyclingTrip = service.GetById(id);
            if (cyclingTrip is null) return NotFound();
            return Ok(cyclingTrip);
        }

        [HttpPost]
        public ActionResult<CyclingTripResponseContract> Create(
            [FromBody] CyclingTripRequestContract cyclingTripRequestContract)
        {
            var created = service.Create(cyclingTripRequestContract);
            return CreatedAtAction(nameof(Get), new { id = created.CyclingTripId }, created);
        }

        [HttpPut("{id}")]
        public ActionResult Update(
            [FromBody] CyclingTripRequestContract cyclingTrip,
            [FromRoute] int id)
        {
            service.Update(id, cyclingTrip);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public ActionResult Delete([FromRoute] int id)
        {
            service.Delete(id);
            return NoContent();
        }
    }
}
