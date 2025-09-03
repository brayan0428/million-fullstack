using Moq;
using Core.Entities;
using Core.Interfaces.Repositories;
using MongoDB.Driver;

namespace MillionBack.Tests
{
    [TestFixture]
    public class AuthServiceTests
    {
        private Mock<IBaseRepository<User>> _mockUserRepository;
        private AuthService _authService;

        [SetUp]
        public void Setup()
        {
            _mockUserRepository = new Mock<IBaseRepository<User>>();
            _authService = new AuthService(_mockUserRepository.Object);
        }

        [Test]
        public async Task Authenticate_WithValidCredentials_ReturnsUser()
        {
            // Arrange
            var password = "Password123!";
            var hashedPassword = BCrypt.Net.BCrypt.HashPassword(password);
            var testUser = new User { Email = "test@example.com", PasswordHash = hashedPassword };

            _mockUserRepository
                .Setup(repo => repo.GetAsync(It.IsAny<FilterDefinition<User>>()))
                .ReturnsAsync(new List<User> { testUser });

            // Act
            var result = await _authService.Authenticate("test@example.com", password);

            // Assert
            Assert.IsNotNull(result);
            Assert.AreEqual("test@example.com", result.Email);
        }

        [Test]
        public void Authenticate_WithInvalidPassword_ThrowsUnauthorizedAccessException()
        {
            // Arrange
            var password = "Password123!";
            var hashedPassword = BCrypt.Net.BCrypt.HashPassword(password);
            var testUser = new User { Email = "test@example.com", PasswordHash = hashedPassword };

            _mockUserRepository
                .Setup(repo => repo.GetAsync(It.IsAny<FilterDefinition<User>>()))
                .ReturnsAsync(new List<User> { testUser });

            // Act & Assert
            Assert.ThrowsAsync<UnauthorizedAccessException>(async () =>
            {
                await _authService.Authenticate("test@example.com", "wrongpassword");
            });
        }

        [Test]
        public void Authenticate_WithNonExistentUser_ThrowsException()
        {
            // Arrange
            _mockUserRepository
                .Setup(repo => repo.GetAsync(It.IsAny<FilterDefinition<User>>()))
                .ReturnsAsync(new List<User>()); // No hay usuarios

            // Act & Assert
            var ex = Assert.ThrowsAsync<Exception>(async () =>
            {
                await _authService.Authenticate("noone@example.com", "Password123!");
            });

            Assert.That(ex.Message, Is.EqualTo("Usuario no encontrado"));
        }
    }
}
