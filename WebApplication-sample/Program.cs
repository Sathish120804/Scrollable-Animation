namespace WebApplication_sample
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            var app = builder.Build();

            if (!app.Environment.IsDevelopment())
            {
                app.UseExceptionHandler("/Error");
                app.UseHsts();
            }

            app.UseHttpsRedirection();

            // ✅ REQUIRED FOR index.html
            app.UseDefaultFiles();   // looks for index.html
            app.UseStaticFiles();    // serves files from wwwroot

            app.Run();
        }
    }
}
