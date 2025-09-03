# Stage 1: build + test
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

# Copiar la solución y proyectos
COPY *.sln ./
COPY Core/Core.csproj Core/
COPY Infrastructure/Infrastructure.csproj Infrastructure/
COPY Services/Services.csproj Services/
COPY API/API.csproj API/
COPY Tests/Tests.csproj Tests/

# Restaurar dependencias
RUN dotnet restore

# Copiar todo el código
COPY . .

# Construir solución
RUN dotnet build -c Release

# Ejecutar tests
RUN dotnet test Tests/Tests.csproj --logger "trx;LogFileName=test_results.trx"

# Stage 2: publicar
WORKDIR /src/API
RUN dotnet publish API.csproj -c Release -o /app/publish

# Stage 3: runtime
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .

EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080

ENTRYPOINT ["dotnet", "API.dll"]
