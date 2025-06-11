using CyclingThroughGhent.Contracts.Customer;
using CyclingThroughGhent.Contracts.Projecten;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Services.Interfaces
{
    public interface ICustomerService
    {
        CustomerResponseContract? LoginEmailAndPassword(string email, string password);
    }
}
