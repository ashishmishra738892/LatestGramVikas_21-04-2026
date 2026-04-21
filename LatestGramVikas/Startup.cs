using Owin;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Microsoft.Owin;
using GramVikas;
using GramVikas.Models;
using System.Data;
using System.Configuration;




[assembly: OwinStartup(typeof(Startup))]
namespace GramVikas
{
    public class Startup
    {
        public void Configuration(IAppBuilder app)
        {
            
            string connectionString = conClass.connectString;
            
           
        }
      
    }
}