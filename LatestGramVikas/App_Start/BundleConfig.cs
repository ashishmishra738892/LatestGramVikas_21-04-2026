using System.Web;
using System.Web.Optimization;

namespace GramVikas
{
    public class BundleConfig
    {
        // For more information on Bundling, visit http://go.microsoft.com/fwlink/?LinkId=254725

        public static void RegisterBundles(BundleCollection bundles)
        {
            bundles.Add(new ScriptBundle("~/bundles/jquery").Include(
                        "~/assets/js/ace-extra.min.js",
                        "~/assets/js/jquery.mobile.custom.min.js",
                        "~/assets/js/bootstrap.min.js",
                        "~/assets/js/ace-elements.min.js",
                        "~/assets/js/ace.min.js",
                        "~/assets/toastr/build/toastr.min.js",
                        "~/assets/sweetalert/lib/sweet-alert.min.js"


                        ));

            bundles.Add(new StyleBundle("~/Content/dropzonescss").Include(
                     "~/Scripts/dropzone/css/basic.css",
                     "~/Scripts/dropzone/css/dropzone.css"));


            bundles.Add(new ScriptBundle("~/bundles/billing").Include(
                    
                     "~/assets/js/ace-extra.min.js",
                     "~/Scripts/globals.js",
                     "~/Scripts/DropdownBinderController.js",
                     "~/Scripts/Transaction.js",
                     "~/assets/js/jquery.maskedinput.min.js",
                     "~/assets/js/jquery-ui.custom.min.js",
                     "~/assets/js/jquery.ui.touch-punch.min.js",                    
                        "~/assets/js/jquery.mobile.custom.min.js",
                        "~/assets/js/bootstrap.min.js",
                        "~/assets/js/ace-elements.min.js",
                        "~/assets/js/ace.min.js",
                        "~/assets/toastr/build/toastr.min.js",
                        "~/assets/sweetalert/lib/sweet-alert.min.js"

                     ));


            bundles.Add(new ScriptBundle("~/bundles/jqueryval").Include(
                       "~/Scripts/jquery.validate*"));

            bundles.Add(new ScriptBundle("~/bundles/dropzone").Include(
                     "~/Scripts/dropzone/dropzone.js"));

            bundles.Add(new StyleBundle("~/Content/css").Include("~/Content/site.css",
                                        "~/assets/css/bootstrap.min.css",
                                        "~/assets/font-awesome/4.2.0/css/font-awesome.min.css",
                                        "~/assets/fonts/fonts.googleapis.com.css",
                                        "~/assets/css/ace.min.css",
                                         "~/assets/toastr/build/toastr.min.css",
                                           "~/assets/sweetalert/lib/sweet-alert.css"
                                          

                                       ));
            BundleTable.EnableOptimizations = true;
        }


      

    }

}