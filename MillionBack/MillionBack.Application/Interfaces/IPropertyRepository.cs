using MillionBack.Application.DTOs;
using MillionBack.Domain.Entities;

namespace MillionBack.Application.Interfaces
{
    public interface IPropertyRepository
    {
        Task<IEnumerable<Property>> GetAsync();
        Task<Property?> GetByIdAsync(string id);
        Task<Property> CreateAsync(PropertyDto dto);
        Task<bool> UpdateAsync(string id, PropertyDto dto);
        Task<bool> DeleteAsync(string id);
    }
}
