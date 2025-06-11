using CyclingThroughGhent.Contracts.Gebruikers;
using CyclingThroughGhent.Contracts.Projecten;
using CyclingThroughGhent.Persistence;
using CyclingThroughGhent.Services.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity.Data;
using Microsoft.AspNetCore.Mvc;

namespace CyclingThroughGhent.API.Controllers
{
    [Route("api/users")]
    [ApiController]
    public class UserController(IUserService service, JwtService jwtService) : ControllerBase
    {
        [HttpGet]
        public ActionResult<IEnumerable<UserResponseContract>> GetAll()
        {
            return Ok(service.GetAll());
        }

        [HttpGet("{id}")]
        public ActionResult<UserResponseContract> Get([FromRoute] int id)
        {
            var user = service.GetById(id);
            if (user is null) return NotFound();
            return Ok(user);
        }

        [HttpPost]
        public ActionResult<object> Create([FromBody] UserRequestContract userRequestContract)
        {
            var created = service.Create(userRequestContract);
            var user = service.GetById(created.Id);

            if (user == null)
                return StatusCode(500, "Fout bij het ophalen van de aangemaakte gebruiker.");

            var token = jwtService.GenerateToken(new User
            {
                UserId = user.Id,
                Email = user.Email
            });

            return Ok(new
            {
                token,
                userId = user.Id
            });
        }


        [HttpPut("{id}")]
        public ActionResult Update(
            [FromBody] UserRequestContract user,
            [FromRoute] int id)
        {
            service.Update(id, user);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public ActionResult Delete([FromRoute] int id)
        {
            service.Delete(id);
            return NoContent();
        }

        [HttpPost("login")]
        public ActionResult<object> Login([FromBody] LoginRequest request)
        {
            var user = service.Authenticate(request.Email, request.Password);
            if (user == null)
                return Unauthorized("Ongeldige inloggegevens");

            var token = jwtService.GenerateToken(new User
            {
                UserId = user.Id,
                Email = user.Email
            });

            return Ok(new
            {
                token,
                user
            });
        }
        public record LoginRequest(string Email, string Password);
    }
}
