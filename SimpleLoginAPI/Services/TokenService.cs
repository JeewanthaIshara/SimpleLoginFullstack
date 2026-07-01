using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

using Microsoft.IdentityModel.Tokens;

using SimpleLoginAPI.Models;

namespace SimpleLoginAPI.Services;

public class TokenService
{
    private readonly IConfiguration _config;

    public TokenService(IConfiguration config)
    {
        _config = config;
    }

    public string CreateToken(User user)
    {
        var claims = new[]
        {
            new Claim(
                JwtRegisteredClaimNames.Email,
                user.Email
            ),

            new Claim(
                "username",
                user.Username
            )
        };

        var key = 
        new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(
                _config["Jwt:Key"]!
            )
        );


        var credentials =
        new SigningCredentials(
        key,
        SecurityAlgorithms.HmacSha256
        );

        var token =
        new JwtSecurityToken(

        issuer:
        _config["Jwt:Issuer"],


        audience:
        _config["Jwt:Audience"],


        claims:claims,


        expires:
        DateTime.Now.AddHours(1),


        signingCredentials:
        credentials

        );

        return new JwtSecurityTokenHandler()
        .WriteToken(token);
    }
}