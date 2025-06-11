using System;
using System.Collections.Generic;

namespace CyclingThroughGhent.Persistence;

public partial class User
{
    public int UserId { get; set; }

    public string Name { get; set; } = null!;

    public string FirstName { get; set; } = null!;

    public string Email { get; set; } = null!;

    public string Password { get; set; } = null!;

    public string Phone { get; set; } = null!;

    public string Residence { get; set; } = null!;

    public DateTime BirthDate { get; set; }

    public virtual ICollection<CyclingTrip> CyclingTrips { get; set; } = new List<CyclingTrip>();
}
