using Microsoft.AspNetCore.Mvc;
using SimpleLoginAPI.DTOs;
using SimpleLoginAPI.Data;
using SimpleLoginAPI.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.Identity.Client;
using SimpleLoginAPI.Services;

namespace SimpleLoginAPI.Controllers;

[ApiController]
[Route("api/[controller]")]

public class AuthController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    private readonly TokenService _tokenService;

    public AuthController(
        ApplicationDbContext context,
        TokenService tokenService
        )
    {
        _context = context;

        _tokenService = tokenService;
    }


    [HttpPost("register")]
    public async Task<IActionResult> Register (RegisterDTO request)
    {
        var existingUser = 
        await _context.Users
        .FirstOrDefaultAsync(
            x => x.Email == request.Email
        );

        if(existingUser != null)
            {
                return BadRequest("User already exists");
            }

        var user = new User
        {
            Username = request.Username,
            Email = request.Email,

            PasswordHash = BCrypt.Net.BCrypt.HashPassword(
                request.Password
            )
        };

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        return Ok("Registration Successfull");

    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDTO request)
    {
        var user = 
        await _context.Users
        .FirstOrDefaultAsync(
            x => x.Email == request.Email
        );

        if(user == null)
        {
            return BadRequest("Invalid email");
        }

        bool passwordValid = 
        BCrypt.Net.BCrypt.Verify(
            request.Password,
            user.PasswordHash
        );

        if(!passwordValid)
        {
            return BadRequest("Wrong Password");
        }

        var token = _tokenService.CreateToken(user);

        return Ok(new 
        {
            message= "Login Successful",
            username = user.Username,

            token = token
        });
    }
}
