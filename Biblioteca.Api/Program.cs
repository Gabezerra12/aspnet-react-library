using Biblioteca.Api.Interfaces;
using Biblioteca.Api.Repositories;
using Biblioteca.Api.Services;
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<
    ILivroRepository,
    LivroRepository>();

builder.Services.AddScoped<
    LivroService>();

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors(options =>
{
    options.AddPolicy("React",
        policy =>
        {
            policy.AllowAnyOrigin()
                  .AllowAnyMethod()
                  .AllowAnyHeader();
        });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.UseCors("React");

app.MapControllers();

app.Run();
