using CyclingThroughGhent.Contracts.Gebruikers;
using CyclingThroughGhent.Persistence;
using CyclingThroughGhent.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Services
{
    public class UserService(CyclingThroughGhentContext context) : IUserService
    {
        public UserResponseContract Create(UserRequestContract request)
        {
            var entity = new User()
            {
                FirstName = request.FirstName,
                Name = request.Name,
                Email = request.Email,
                Phone = request.Phone,
                BirthDate = request.BirthDate,
                Residence = request.Residence,
                Password = request.Password,
            };
            context.Users.Add(entity);
            context.SaveChanges();
            return MapToContract(entity);
        }

        public void Delete(int id)
        {
            var entity = context.Users.Find(id);
            if (entity is null) return;
            context.Users.Remove(entity);
            context.SaveChanges();
        }

        public List<UserResponseContract> GetAll()
        {
            return context.Users.ToList().Select(c => MapToContract(c)).ToList();
        }

        public UserResponseContract? GetById(int id)
        {
            var entity = context.Users.Find(id);
            return entity is null ? null : MapToContract(entity);
        }

        public void Update(int id, UserRequestContract contract)
        {
            var entity = context.Users.Find(id);
            if (entity is null)
                throw new Exception("User bestaat niet.");
            entity.FirstName = contract.FirstName;
            entity.Name = contract.Name;
            entity.Email = contract.Email;
            entity.Phone = contract.Phone;
            entity.BirthDate = contract.BirthDate;
            entity.Residence = contract.Residence;
            entity.Password = contract.Password;
            context.SaveChanges();
        }
        
        public UserResponseContract? Authenticate(string email, string password)
        {
            var user = context.Users.FirstOrDefault(u => u.Email == email && u.Password == password);
            return user is null ? null : MapToContract(user);
        }
        private UserResponseContract MapToContract(User entity)
        {
            return new UserResponseContract()
            {
                Id = entity.UserId,
                FirstName = entity.FirstName,
                Name = entity.Name,
                Email = entity.Email,
                Phone = entity.Phone,
                BirthDate = entity.BirthDate,
                Residence = entity.Residence,
                Password = entity.Password,
            };
        }
        
        
    }
}
