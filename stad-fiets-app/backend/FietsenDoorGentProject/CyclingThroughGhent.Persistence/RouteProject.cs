using System;
using System.Collections.Generic;

namespace CyclingThroughGhent.Persistence;

public partial class RouteProject
{
    public int RouteProjectId { get; set; }

    public int RouteId { get; set; }

    public int ProjectId { get; set; }

    public int Sequence { get; set; }

    public virtual Project Project { get; set; } = null!;

    public virtual Route Route { get; set; } = null!;
}
