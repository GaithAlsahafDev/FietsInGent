using CyclingThroughGhent.Contracts.Projecten;
using CyclingThroughGhent.Persistence;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Services.Interfaces
{
    public interface IProjectService
    {
        ProjectResponseContract? GetById(int id);
        void Delete(int id);
        List<ProjectResponseContract> GetAll();
        ProjectResponseContract Create(ProjectRequestContract request);
        void Update(int id, ProjectRequestContract contract);
        Task UploadProjectPhotoAsync(int id, IFormFile file);

    }
}
