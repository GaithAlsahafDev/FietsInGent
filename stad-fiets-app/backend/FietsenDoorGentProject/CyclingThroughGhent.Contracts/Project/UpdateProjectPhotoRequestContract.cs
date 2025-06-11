using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace CyclingThroughGhent.Contracts.Project
{
    public class UpdateProjectPhotoRequestContract
    {
        public IFormFile Photo { get; set; }

    }
}
