using CyclingThroughGhent.Persistence;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Contracts.Gebruikers
{
    public class UserRequestContract
    {
        public string Name { get; set; } = null!;

        public string FirstName { get; set; } = null!;

        public string Email { get; set; } = null!;

        public string Password { get; set; } = null!;

        public string Phone { get; set; } = null!;

        public string Residence { get; set; } = null!;

        public DateTime BirthDate { get; set; }

    }
}

