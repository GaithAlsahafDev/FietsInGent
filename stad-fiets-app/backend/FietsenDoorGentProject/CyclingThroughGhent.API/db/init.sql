DROP DATABASE IF EXISTS CyclingThroughGhent;
CREATE DATABASE CyclingThroughGhent;
USE CyclingThroughGhent;

CREATE TABLE Project (
    ProjectID INT AUTO_INCREMENT PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    GPS_Latitude DECIMAL(9,6) NOT NULL,
    GPS_Longitude DECIMAL(9,6) NOT NULL,
    Description NVARCHAR(500) NOT NULL,
    PhotoUrl NVARCHAR(500) NULL,
    AdressAsString NVARCHAR(500) NOT NULL,
    SiteType ENUM('Innovatief Wonen', 'Stadsontwikkeling', 'Groene Initiatieven') NOT NULL,
    EntryFee DECIMAL(10,2) NULL,
    Accessibility ENUM('Geen beperkingen', 'Rolstoeltoegankelijk', 'Blinden & slechtzienden', 'Auditief toegankelijk', 'Niet toegankelijk') NOT NULL DEFAULT 'Geen beperkingen',
    Active BOOLEAN NOT NULL DEFAULT 1
);

CREATE TABLE Route (
    RouteID INT AUTO_INCREMENT PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    Distance FLOAT NOT NULL,
    Duration INT NOT NULL,
    CopyRight NVARCHAR(100) NOT NULL,
    Description NVARCHAR(500) NULL,
    CreatedDate DATETIME NOT NULL DEFAULT current_timestamp,
    Active BOOLEAN NOT NULL DEFAULT 1
);

CREATE TABLE Waypoint (
    WaypointID INT AUTO_INCREMENT PRIMARY KEY,
    RouteID INT NOT NULL,
    GPS_Latitude DECIMAL(9,6) NOT NULL,
    GPS_Longitude DECIMAL(9,6) NOT NULL,
    Description NVARCHAR(500) NULL,
    Sequence INT NOT NULL,
    FOREIGN KEY (RouteID) REFERENCES Route(RouteID) ON DELETE CASCADE
);

CREATE TABLE RouteProject (
    RouteProjectID INT AUTO_INCREMENT PRIMARY KEY,
    RouteID INT NOT NULL,
    ProjectID INT NOT NULL,
    Sequence INT NOT NULL,
    FOREIGN KEY (RouteID) REFERENCES Route(RouteID) ON DELETE CASCADE,
    FOREIGN KEY (ProjectID) REFERENCES Project(ProjectID) ON DELETE CASCADE
);

CREATE TABLE Customer (
    CustomerID INT AUTO_INCREMENT PRIMARY KEY,
    Email NVARCHAR(100) NOT NULL UNIQUE,
    Password NVARCHAR(255) NOT NULL
);

CREATE TABLE User (
    UserID INT AUTO_INCREMENT PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    FirstName NVARCHAR(100) NOT NULL,
    Email NVARCHAR(100) NOT NULL UNIQUE,
    Password NVARCHAR(255) NOT NULL,
    Phone NVARCHAR(20) NOT NULL,
    Residence NVARCHAR(100) NOT NULL,
    BirthDate DATETIME NOT NULL
);

CREATE TABLE CyclingTrip (
    CyclingTripID INT AUTO_INCREMENT PRIMARY KEY,
    UserID INT NOT NULL,
    RouteID INT NOT NULL,
    Date DATETIME NOT NULL DEFAULT current_timestamp,
    NumberOfPeople INT NOT NULL,
    Time TIME NOT NULL,
    Feedback NVARCHAR(500) NULL,
    FOREIGN KEY (UserID) REFERENCES User(UserID) ON DELETE CASCADE,
    FOREIGN KEY (RouteID) REFERENCES Route(RouteID) ON DELETE CASCADE
);

CREATE TABLE VisitedLocation (
    VisitedLocationID INT AUTO_INCREMENT PRIMARY KEY,
    CyclingTripID INT NOT NULL,
    ProjectID INT NOT NULL,
    FOREIGN KEY (CyclingTripID) REFERENCES CyclingTrip(CyclingTripID) ON DELETE CASCADE,
    FOREIGN KEY (ProjectID) REFERENCES Project(ProjectID) ON DELETE CASCADE
);
