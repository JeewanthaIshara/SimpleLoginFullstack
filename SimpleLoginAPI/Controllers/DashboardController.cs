using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace SimpleLoginAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DashboardController : ControllerBase
{
    [Authorize]
    [HttpGet]
    public IActionResult GetDashboard()
    {
        return Ok(new
        {
            message = "Welcome to your dashboard"
        }
        );
    }
}
