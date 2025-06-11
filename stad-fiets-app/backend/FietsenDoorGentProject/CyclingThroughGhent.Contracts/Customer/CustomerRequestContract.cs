using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Contracts.Customer
{
    public class CustomerRequestContract
    {
        public required string Email { get; set; } = null!;

        public required string Password { get; set; } = null!;
    }
}
