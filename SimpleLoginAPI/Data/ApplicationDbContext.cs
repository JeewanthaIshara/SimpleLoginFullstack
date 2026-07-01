using Microsoft.EntityFrameworkCore;
using SimpleLoginAPI.Models;

namespace SimpleLoginAPI.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(
        DbContextOptions<ApplicationDbContext> options
        ) : base(options)
    {}

    public DbSet<User> Users {get; set;}
}