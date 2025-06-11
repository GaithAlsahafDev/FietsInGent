using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using Pomelo.EntityFrameworkCore.MySql.Scaffolding.Internal;

namespace CyclingThroughGhent.Persistence;

public partial class CyclingThroughGhentContext : DbContext
{
    public CyclingThroughGhentContext()
    {
    }

    public CyclingThroughGhentContext(DbContextOptions<CyclingThroughGhentContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Customer> Customers { get; set; }

    public virtual DbSet<CyclingTrip> CyclingTrips { get; set; }

    public virtual DbSet<Project> Projects { get; set; }

    public virtual DbSet<Route> Routes { get; set; }

    public virtual DbSet<RouteProject> RouteProjects { get; set; }

    public virtual DbSet<User> Users { get; set; }

    public virtual DbSet<VisitedLocation> VisitedLocations { get; set; }

    public virtual DbSet<Waypoint> Waypoints { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder
            .UseCollation("utf8mb4_0900_ai_ci")
            .HasCharSet("utf8mb4");

        modelBuilder.Entity<Customer>(entity =>
        {
            entity.HasKey(e => e.CustomerId).HasName("PRIMARY");

            entity.ToTable("Customer");

            entity.HasIndex(e => e.Email, "Email").IsUnique();

            entity.Property(e => e.CustomerId).HasColumnName("CustomerID");
            entity.Property(e => e.Email)
                .HasMaxLength(100)
                .UseCollation("utf8mb3_general_ci")
                .HasCharSet("utf8mb3");
            entity.Property(e => e.Password)
                .HasMaxLength(255)
                .UseCollation("utf8mb3_general_ci")
                .HasCharSet("utf8mb3");
        });

        modelBuilder.Entity<CyclingTrip>(entity =>
        {
            entity.HasKey(e => e.CyclingTripId).HasName("PRIMARY");

            entity.ToTable("CyclingTrip");

            entity.HasIndex(e => e.RouteId, "RouteID");

            entity.HasIndex(e => e.UserId, "UserID");

            entity.Property(e => e.CyclingTripId).HasColumnName("CyclingTripID");
            entity.Property(e => e.Date)
                .HasDefaultValueSql("CURRENT_TIMESTAMP")
                .HasColumnType("datetime");
            entity.Property(e => e.Feedback)
                .HasMaxLength(500)
                .UseCollation("utf8mb3_general_ci")
                .HasCharSet("utf8mb3");
            entity.Property(e => e.RouteId).HasColumnName("RouteID");
            entity.Property(e => e.Time).HasColumnType("time");
            entity.Property(e => e.UserId).HasColumnName("UserID");

            entity.HasOne(d => d.Route).WithMany(p => p.CyclingTrips)
                .HasForeignKey(d => d.RouteId)
                .HasConstraintName("CyclingTrip_ibfk_2");

            entity.HasOne(d => d.User).WithMany(p => p.CyclingTrips)
                .HasForeignKey(d => d.UserId)
                .HasConstraintName("CyclingTrip_ibfk_1");
        });

        modelBuilder.Entity<Project>(entity =>
        {
            entity.HasKey(e => e.ProjectId).HasName("PRIMARY");

            entity.ToTable("Project");

            entity.Property(e => e.ProjectId).HasColumnName("ProjectID");
            entity.Property(e => e.Accessibility)
                .HasDefaultValueSql("'Geen beperkingen'")
                .HasColumnType("enum('Geen beperkingen','Rolstoeltoegankelijk','Blinden & slechtzienden','Auditief toegankelijk','Niet toegankelijk')");
            entity.Property(e => e.Active)
                .IsRequired()
                .HasDefaultValueSql("'1'");
            entity.Property(e => e.Description)
                .HasMaxLength(500)
                .UseCollation("utf8mb3_general_ci")
                .HasCharSet("utf8mb3");
            entity.Property(e => e.EntryFee).HasPrecision(10, 2);
            entity.Property(e => e.GpsLatitude)
                .HasPrecision(9, 6)
                .HasColumnName("GPS_Latitude");
            entity.Property(e => e.GpsLongitude)
                .HasPrecision(9, 6)
                .HasColumnName("GPS_Longitude");
            entity.Property(e => e.Name)
                .HasMaxLength(100)
                .UseCollation("utf8mb3_general_ci")
                .HasCharSet("utf8mb3");
            entity.Property(e => e.SiteType).HasColumnType("enum('Innovatief Wonen','Stadsontwikkeling','Groene Initiatieven')");
        });

        modelBuilder.Entity<Route>(entity =>
        {
            entity.HasKey(e => e.RouteId).HasName("PRIMARY");

            entity.ToTable("Route");

            entity.Property(e => e.RouteId).HasColumnName("RouteID");
            entity.Property(e => e.Active)
                .IsRequired()
                .HasDefaultValueSql("'1'");
            entity.Property(e => e.CreatedDate)
                .HasDefaultValueSql("CURRENT_TIMESTAMP")
                .HasColumnType("datetime");
            entity.Property(e => e.Description)
                .HasMaxLength(500)
                .UseCollation("utf8mb3_general_ci")
                .HasCharSet("utf8mb3");
            entity.Property(e => e.Name)
                .HasMaxLength(100)
                .UseCollation("utf8mb3_general_ci")
                .HasCharSet("utf8mb3");
            entity.Property(e => e.Copyright).HasColumnName("CopyRight")
                .HasMaxLength(100)
                .UseCollation("utf8mb3_general_ci")
                .HasCharSet("utf8mb3");

        });

        modelBuilder.Entity<RouteProject>(entity =>
        {
            entity.HasKey(e => e.RouteProjectId).HasName("PRIMARY");

            entity.ToTable("RouteProject");

            entity.HasIndex(e => e.ProjectId, "ProjectID");

            entity.HasIndex(e => e.RouteId, "RouteID");

            entity.Property(e => e.RouteProjectId).HasColumnName("RouteProjectID");
            entity.Property(e => e.ProjectId).HasColumnName("ProjectID");
            entity.Property(e => e.RouteId).HasColumnName("RouteID");

            entity.HasOne(d => d.Project).WithMany(p => p.RouteProjects)
                .HasForeignKey(d => d.ProjectId)
                .HasConstraintName("RouteProject_ibfk_2");

            entity.HasOne(d => d.Route).WithMany(p => p.RouteProjects)
                .HasForeignKey(d => d.RouteId)
                .HasConstraintName("RouteProject_ibfk_1");
        });

        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(e => e.UserId).HasName("PRIMARY");

            entity.ToTable("User");

            entity.HasIndex(e => e.Email, "Email").IsUnique();

            entity.Property(e => e.UserId).HasColumnName("UserID");
            entity.Property(e => e.BirthDate).HasColumnType("datetime");
            entity.Property(e => e.Email)
                .HasMaxLength(100)
                .UseCollation("utf8mb3_general_ci")
                .HasCharSet("utf8mb3");
            entity.Property(e => e.FirstName)
                .HasMaxLength(100)
                .UseCollation("utf8mb3_general_ci")
                .HasCharSet("utf8mb3");
            entity.Property(e => e.Name)
                .HasMaxLength(100)
                .UseCollation("utf8mb3_general_ci")
                .HasCharSet("utf8mb3");
            entity.Property(e => e.Password)
                .HasMaxLength(255)
                .UseCollation("utf8mb3_general_ci")
                .HasCharSet("utf8mb3");
            entity.Property(e => e.Phone)
                .HasMaxLength(20)
                .UseCollation("utf8mb3_general_ci")
                .HasCharSet("utf8mb3");
            entity.Property(e => e.Residence)
                .HasMaxLength(100)
                .UseCollation("utf8mb3_general_ci")
                .HasCharSet("utf8mb3");
        });

        modelBuilder.Entity<VisitedLocation>(entity =>
        {
            entity.HasKey(e => e.VisitedLocationId).HasName("PRIMARY");

            entity.ToTable("VisitedLocation");

            entity.HasIndex(e => e.CyclingTripId, "CyclingTripID");

            entity.HasIndex(e => e.ProjectId, "ProjectID");

            entity.Property(e => e.VisitedLocationId).HasColumnName("VisitedLocationID");
            entity.Property(e => e.CyclingTripId).HasColumnName("CyclingTripID");
            entity.Property(e => e.ProjectId).HasColumnName("ProjectID");

            entity.HasOne(d => d.CyclingTrip).WithMany(p => p.VisitedLocations)
                .HasForeignKey(d => d.CyclingTripId)
                .HasConstraintName("VisitedLocation_ibfk_1");

            entity.HasOne(d => d.Project).WithMany(p => p.VisitedLocations)
                .HasForeignKey(d => d.ProjectId)
                .HasConstraintName("VisitedLocation_ibfk_2");
        });

        modelBuilder.Entity<Waypoint>(entity =>
        {
            entity.HasKey(e => e.WaypointId).HasName("PRIMARY");

            entity.ToTable("Waypoint");

            entity.HasIndex(e => e.RouteId, "RouteID");

            entity.Property(e => e.WaypointId).HasColumnName("WaypointID");
            entity.Property(e => e.GpsLatitude)
                .HasPrecision(9, 6)
                .HasColumnName("GPS_Latitude");
            entity.Property(e => e.GpsLongitude)
                .HasPrecision(9, 6)
                .HasColumnName("GPS_Longitude");
            entity.Property(e => e.RouteId).HasColumnName("RouteID");

            entity.HasOne(d => d.Route).WithMany(p => p.Waypoints)
                .HasForeignKey(d => d.RouteId)
                .HasConstraintName("Waypoint_ibfk_1");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
