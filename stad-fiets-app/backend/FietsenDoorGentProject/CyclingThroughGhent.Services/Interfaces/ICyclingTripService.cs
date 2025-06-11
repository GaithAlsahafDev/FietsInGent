using CyclingThroughGhent.Contracts.Projecten;
using CyclingThroughGhent.Contracts.VisitedLocation;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Services.Interfaces
{
    public interface ICyclingTripService
    {
        CyclingTripResponseContract? GetById(int id);
        void Delete(int id);
        List<CyclingTripResponseContract> GetAll();
        CyclingTripResponseContract Create(CyclingTripRequestContract request);
        void Update(int id, CyclingTripRequestContract contract);
    }
}
