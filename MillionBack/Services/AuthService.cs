using BCrypt.Net;
using Core.Entities;
using Core.Interfaces.Repositories;
using Core.Interfaces.Services;
using MongoDB.Driver;
using System.Linq.Expressions;

public class AuthService : IAuthService
{
    private readonly IBaseRepository<User> _userRepository;

    public AuthService(IBaseRepository<User> userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task<User> Authenticate(string email, string password)
    {
        var filter = Builders<User>.Filter.Eq("email", email);
        var user = (await _userRepository.GetAsync(filter)).FirstOrDefault();

        if (user == null)
            throw new Exception("Usuario no encontrado");

        if (!BCrypt.Net.BCrypt.Verify(password, user.PasswordHash))
            throw new UnauthorizedAccessException("Credenciales invalidas");

        return user;
    }

}
