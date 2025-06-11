using CyclingThroughGhent.Contracts.Project;
using CyclingThroughGhent.Contracts.Projecten;
using CyclingThroughGhent.Services.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CyclingThroughGhent.API.Controllers
{
    [Route("api/projects")]
    [ApiController]
    public class ProjectController(IProjectService service) : ControllerBase
    {
        [HttpGet]
        public ActionResult<IEnumerable<ProjectResponseContract>> GetAll()
        {
            return Ok(service.GetAll());
        }

        [HttpGet("{id}")]
        public ActionResult<ProjectResponseContract> Get([FromRoute] int id)
        {
            var project = service.GetById(id);
            if (project is null) return NotFound();
            return Ok(project);
        }

        [HttpPost]
        public ActionResult<ProjectResponseContract> Create(
            [FromBody] ProjectRequestContract projectRequestContract)
        {
            var created = service.Create(projectRequestContract);
            return CreatedAtAction(nameof(Get), new { id = created.ProjectId }, created);
        }

        [HttpPut("{id}")]
        public ActionResult Update(
            [FromBody] ProjectRequestContract project,
            [FromRoute] int id)
        {
            service.Update(id, project);
            return NoContent();
        }

        //blob storage voorzien
        [HttpPost("{id}/photo")]
        public async Task<ActionResult> UploadPhoto(
            [FromRoute] int id,
            [FromForm] UpdateProjectPhotoRequestContract request)
        {
            if (request.Photo == null || request.Photo.Length == 0)
            {
                return BadRequest("No file uploaded.");
            }

            await service.UploadProjectPhotoAsync(id, request.Photo);

            return Ok();
            
        }

        [HttpDelete("{id}")]
        public ActionResult Delete([FromRoute] int id)
        {
            service.Delete(id);
            return NoContent();
        }
    }
}
