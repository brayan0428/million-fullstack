namespace MillionBack.Application.DTOs
{
    public class PropertyTraceDto
    {
        public string IdProperty { get; set; } = null!;
        public DateTime DateSale { get; set; }
        public string Name { get; set; } = null!;
        public decimal Value { get; set; }
        public decimal Tax { get; set; }
    }
}
