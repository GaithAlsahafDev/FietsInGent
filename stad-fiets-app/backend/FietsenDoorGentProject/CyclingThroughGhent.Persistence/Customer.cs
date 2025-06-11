using System;
using System.Collections.Generic;

namespace CyclingThroughGhent.Persistence;

public partial class Customer
{
    public int CustomerId { get; set; }

    public string Email { get; set; } = null!;

    public string Password { get; set; } = null!;
}
