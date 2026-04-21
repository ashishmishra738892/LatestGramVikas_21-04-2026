using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace GramVikas.Models
{
    interface ICommon 
    {
        DataSet getDataSet();
        void save( out string message);
      
        bool getObject();
    }
}
