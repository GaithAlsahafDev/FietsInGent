using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Models;
using CyclingThroughGhent.Contracts.Projecten;
using CyclingThroughGhent.Persistence;
using CyclingThroughGhent.Services.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Services
{
    public class ProjectService(CyclingThroughGhentContext context, IConfiguration configuration) : IProjectService
    {
        public ProjectResponseContract Create(ProjectRequestContract request)
        {
            var entity = new Project()
            {
                Name = request.Name,
                GpsLatitude = request.GpsLatitude,
                GpsLongitude = request.GpsLongitude,
                Description = request.Description,
                AdressAsString = request.AdressAsString,
                SiteType = request.SiteType,
                EntryFee = request.EntryFee,
                Accessibility = request.Accessibility,
            };

            context.Projects.Add(entity);
            context.SaveChanges();

            return MapToContract(entity);
        }


        public void Delete(int id)
        {
            //ipv delete, active op false zetten
            var entity = context.Projects.Find(id);
            if (entity is null) return;
            entity.Active = false;
            context.SaveChanges();
        }

        public List<ProjectResponseContract> GetAll()
        {
            return context.Projects.ToList().Select(c => MapToContract(c)).ToList();
        }

        public ProjectResponseContract? GetById(int id)
        {
            var entity = context.Projects.Find(id);
            return entity is null ? null : MapToContract(entity);
        }

        public void Update(int id, ProjectRequestContract contract)
        {
            var entity = context.Projects.Find(id);

            if (entity is null)
                throw new Exception("Project bestaat niet.");

            entity.Name = contract.Name;
            entity.Description = contract.Description;
            entity.EntryFee = contract.EntryFee;
            entity.Accessibility = contract.Accessibility;
            entity.SiteType = contract.SiteType;

            context.Projects.Update(entity);
            context.SaveChanges();
        }


        private static ProjectResponseContract MapToContract(Project entity)
        {
            return new ProjectResponseContract()
            {
                ProjectId = entity.ProjectId,
                Name = entity.Name,
                GpsLatitude = entity.GpsLatitude,
                GpsLongitude = entity.GpsLongitude,
                AdressAsString = entity.AdressAsString,
                Description = entity.Description,
                SiteType = entity.SiteType,
                EntryFee = entity.EntryFee,
                Accessibility = entity.Accessibility,
                PhotoUrl = entity.PhotoUrl
            };
        }

        public async Task UploadProjectPhotoAsync(int id, IFormFile file)
        {
            var project = await context.Projects.FindAsync(id);
            if (project == null)
            {
                return;
            }

            var client = new BlobServiceClient(configuration.GetConnectionString("BlobStorage"));
            var container = client.GetBlobContainerClient("projectphotos");
            await container.CreateIfNotExistsAsync();

            var fileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
            var blob = container.GetBlobClient(fileName);
            var uploadOptions = new BlobUploadOptions() // Optioneel, dit zet de content type en wordt dan gezien als foto
            {
                HttpHeaders = new BlobHttpHeaders()
                {
                    ContentType = file.ContentType
                }
            };

            await blob.UploadAsync(file.OpenReadStream(), uploadOptions);

            project.PhotoUrl = blob.Uri.ToString();
            context.Projects.Update(project);
            await context.SaveChangesAsync();
        }
    }
}
