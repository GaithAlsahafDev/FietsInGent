using System.Text;
using CyclingThroughGhent.API;
using CyclingThroughGhent.Persistence;
using CyclingThroughGhent.Services;
using CyclingThroughGhent.Services.Interfaces;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173") // Adjust to your React dev server URL
                  .AllowAnyHeader()
                  .AllowAnyMethod()
                  .AllowCredentials();
        });
});

builder.Services.AddOpenApi();

// Add services to the container.
var connectionString = builder.Configuration.GetConnectionString("LocalMySQL");

var serverVersion = new MySqlServerVersion(ServerVersion.AutoDetect(connectionString));
builder.Services.AddDbContext<CyclingThroughGhentContext>(options =>
    options.UseMySql(connectionString, serverVersion));

builder.Services.AddScoped<IProjectService, ProjectService>();
builder.Services.AddScoped<IRouteService, RouteService>();
builder.Services.AddScoped<ICustomerService, CustomerService>();
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<ICyclingTripService, CyclingTripService>();

builder.Services.AddScoped<JwtService>();
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = "jouw-app",
        ValidAudience = "jouw-app",
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes("supergeheimetokenkey"))
    };
});



builder.Services.AddControllers();

var app = builder.Build();
app.MapOpenApi();
app.MapScalarApiReference();

app.UseCors("AllowReactApp");

app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
