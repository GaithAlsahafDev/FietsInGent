using CyclingThroughGhent.Contracts.Customer;
using CyclingThroughGhent.Contracts.Projecten;
using CyclingThroughGhent.Persistence;
using CyclingThroughGhent.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Services
{
    public class CustomerService(CyclingThroughGhentContext context) : ICustomerService
    {
        private static CustomerResponseContract MapToContract(Customer entity)
        {
            return new CustomerResponseContract()
            {
                Email = entity.Email,
            };
        }

        public CustomerResponseContract? LoginEmailAndPassword(string email, string password)
        {
            var entity = context.Customers.FirstOrDefault(x => x.Email == email && x.Password == password);
            return entity is null ? null : MapToContract(entity);
        }
    }
}
