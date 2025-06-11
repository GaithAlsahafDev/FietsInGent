using CyclingThroughGhent.Contracts.Customer;
using CyclingThroughGhent.Contracts.Projecten;
using CyclingThroughGhent.Services.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CyclingThroughGhent.API.Controllers
{
    [Route("api/customers")]
    [ApiController]
    public class CustomerController(ICustomerService service) : ControllerBase
    {
        [HttpPost]
        public ActionResult<CustomerResponseContract> Login([FromBody] CustomerRequestContract request)
        {
            var login = service.LoginEmailAndPassword(request.Email,request.Password);
            if (login is null) return Unauthorized();
            return Ok(login);
        }
    }
}
