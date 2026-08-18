using Biblioteca.Api.Interfaces;
using Biblioteca.Api.Repositories;
using Biblioteca.Api.Services;

var builder = WebApplication.CreateBuilder(args);

// Repositório como Singleton: é isso que faz o "banco em RAM" ser
// compartilhado entre todas as requisições enquanto a API estiver rodando.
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
            // Restrito à origem do Vite em desenvolvimento.
            // Evite AllowAnyOrigin() mesmo em projetos de estudo —
            // é um hábito melhor levar para produção.
            policy.WithOrigins("http://localhost:5173")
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

app.UseCors("React");

app.UseAuthorization();

app.MapControllers();

app.Run();