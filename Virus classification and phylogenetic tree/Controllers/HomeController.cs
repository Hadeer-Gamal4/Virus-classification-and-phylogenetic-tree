using Microsoft.AspNetCore.Mvc;

namespace YourProjectName.Controllers
{
    public class HomeController : Controller
    {
        // صفحة الـ Home الرئيسية
        public IActionResult HomePage()
        {
            return View("~/Views/Home/HomePage.cshtml");
        }

        // صفحة الـ Full Tree
        public IActionResult fullTree()
        {
            return View("~/Views/fullTree/fullTree.cshtml");
        }

        // صفحة Simplified Tree 1
        public IActionResult simplifiedTree1()
        {
            return View("~/Views/simplifiedTree1/simplifiedTree1.cshtml");
        }

        // صفحة Simplified Tree 2
        public IActionResult simplifiedTree2()
        {
            return View("~/Views/simplifiedTree2/simplifiedTree2.cshtml");
        }
    }
}
