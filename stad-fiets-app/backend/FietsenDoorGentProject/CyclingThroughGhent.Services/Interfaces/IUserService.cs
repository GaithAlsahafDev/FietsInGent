using CyclingThroughGhent.Contracts.Gebruikers;
using CyclingThroughGhent.Contracts.Projecten;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Services.Interfaces
{
    public interface IUserService
    {
        UserResponseContract? GetById(int id);
        void Delete(int id);
        List<UserResponseContract> GetAll();
        UserResponseContract Create(UserRequestContract request);
        void Update(int id, UserRequestContract contract);
        public UserResponseContract? Authenticate(string email, string password);
    }
}
