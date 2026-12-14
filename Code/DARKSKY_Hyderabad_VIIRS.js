// DARKSKY - Hyderabad night Light Research 
// select the Hyderabad study area 
var hyderabad = ee.Geometry.Rectangle([
 
 
 78.15, 17.15,
 78.75, 17.65

]);

// centre the map on hyderabad

Map.centerObject(hyderabad, 10)

//add layer to the map 

Map.addLayer(
  hyderabad,
  {color: 'red'},
  'Study Area Boundary'
  );
  //load the VIIRS night time lights dataset
  var collection = ee.ImageCollection(
    'NOAA/VIIRS/DNB/ANNUAL_V22');
    
  print('VIIRS Collection:', collection);
  print('Number of Images:', collection.size());
  
  //select the 2022 image
  var image = ee.Image(
    collection.filterDate(
      '2022-01-01',
      '2023-01-01'
      ).first() 
      );
      
      //check selected image 
      
      print('Selected 2022 Image:', image);
      
      // select the average night-light measurement 
      var nightLights = image.select('average');
      
      //check the selected band
      print('Average night-light band:', nightLights);
      // display hyderabad's night time lights
      Map.addLayer(
        nightLights.clip(hyderabad),
        {
          min: 0,
          max: 30,
          palette: ['black', 'blue', 'yellow', 'red']
        },
        'Hyderabad Night Lights 2022'
        );
        
      //calculate mean radiance across Hyderabad 
      var meanRadiance = nightLights.reduceRegion({
        reducer: ee.Reducer.mean(),
        geometry: hyderabad,
        scale: 464,
        maxPixels: 1e9
        
      });
      
      // diplay the result 
      print('Mean Night-time Radiance:', meanRadiance);
      
      //calculateadditional radiance statistics
      var radianceStats = nightLights.reduceRegion({
        
        reducer: ee.Reducer.minMax()
        
        .combine({
          
        reducer2: ee.Reducer.median(),
        sharedInputs: true
        }),
        geometry:hyderabad,
        scale: 464,
        maxPixels: 1e9
      });
      
      // display the statistics 
      print('Radiance Statistics', radianceStats);
      
      //creating our first urban study zone
      
      var urban1 = ee.Geometry.Rectangle([
        78.45, 17.37,
        78.47, 17.39
        ]);
        
        // display the zone on the map 
        Map.addLayer(
          urban1,
          {color: 'blue'},
          'Urban Zone 1');
          //calculate mean radiance for urban 1
          var meanUrban1 = nightLights.reduceRegion({
            reducer: ee.Reducer.mean(),
            geometry: urban1,
            scale: 464,
            maxPixels: 1e5
          });
          // calculating min max and median for urban1
          var RadianceStatsUrban1 = nightLights.reduceRegion({
            
            reducer: ee.Reducer.minMax()
            .combine({
              reducer2: ee.Reducer.median(),
              sharedInputs: true}),
              geometry: urban1,
              scale: 464,
              maxPixels: 1e5
          });
          
          print('Mean Radiance - Urban 1:', meanUrban1);
          
          print('Radiance Statistics - Urban 1',RadianceStatsUrban1);
      
            //creating our Second urban study zone
      
      var urban2 = ee.Geometry.Rectangle([
        78.37, 17.44,
        78.39, 17.46
        ]);
        
        // display the zone on the map 
        Map.addLayer(
          urban2,
          {color: 'cyan'},
          'Urban Zone 2');
          //calculate mean radiance for urban 2
          var meanUrban2 = nightLights.reduceRegion({
            reducer: ee.Reducer.mean(),
            geometry: urban2,
            scale: 464,
            maxPixels: 1e5
          });
          // calculating min max and median for urban2
          var RadianceStatsUrban2 = nightLights.reduceRegion({
            
            reducer: ee.Reducer.minMax()
            .combine({
              reducer2: ee.Reducer.median(),
              sharedInputs: true}),
              geometry: urban2,
              scale: 464,
              maxPixels: 1e5
          });
          
          print('Mean Radiance - Urban 2:', meanUrban2);
          
          print('Radiance Statistics - Urban 2',RadianceStatsUrban2);
          
     //creating our Third urban study zone
      
      var urban3 = ee.Geometry.Rectangle([
        78.49, 17.44,
        78.51, 17.46
        ]);
        
        // display the zone on the map 
        Map.addLayer(
          urban3,
          {color: 'green'},
          'Urban Zone 3');
          //calculate mean radiance for urban 3
          var meanUrban3 = nightLights.reduceRegion({
            reducer: ee.Reducer.mean(),
            geometry: urban3,
            scale: 464,
            maxPixels: 1e5
          });
          // calculating min max and median for urban3
          var RadianceStatsUrban3 = nightLights.reduceRegion({
            
            reducer: ee.Reducer.minMax()
            .combine({
              reducer2: ee.Reducer.median(),
              sharedInputs: true}),
              geometry: urban3,
              scale: 464,
              maxPixels: 1e5
          });
          
          print('Mean Radiance - Urban 3:', meanUrban3);
          
          print('Radiance Statistics - Urban 3',RadianceStatsUrban3);
          
           //creating our first  suburban study zone
      
      var suburban1 = ee.Geometry.Rectangle([
        78.34, 17.50,
        78.36, 17.52
        ]);
        
        // display the zone on the map 
        Map.addLayer(
          suburban1,
          {color: 'DarkRed'},
          'Suburban 1');
          //calculate mean radiance for suburban 1
          var meanSubUrban1 = nightLights.reduceRegion({
            reducer: ee.Reducer.mean(),
            geometry: suburban1,
            scale: 464,
            maxPixels: 1e5
          });
          // calculating min max and median for suburban3
          var RadianceStatsSubUrban1 = nightLights.reduceRegion({
            
            reducer: ee.Reducer.minMax()
            .combine({
              reducer2: ee.Reducer.median(),
              sharedInputs: true}),
              geometry: suburban1,
              scale: 464,
              maxPixels: 1e5
          });
          
          print('Mean Radiance - SubUrban 1:', meanSubUrban1);
          
          print('Radiance Statistics - SubUrban 1',RadianceStatsSubUrban1);
          
       //creating our second  suburban study zone
      
      var suburban2 = ee.Geometry.Rectangle([
        78.48, 17.48,
        78.50, 17.50
        ]);
        
        // display the zone on the map 
        Map.addLayer(
          suburban2,
          {color: 'Indigo'},
          'Suburban 2');
          //calculate mean radiance for suburban 2
          var meanSubUrban2 = nightLights.reduceRegion({
            reducer: ee.Reducer.mean(),
            geometry: suburban2,
            scale: 464,
            maxPixels: 1e5
          });
          // calculating min max and median for suburban 2
          var RadianceStatsSubUrban2 = nightLights.reduceRegion({
            
            reducer: ee.Reducer.minMax()
            .combine({
              reducer2: ee.Reducer.median(),
              sharedInputs: true}),
              geometry: suburban2,
              scale: 464,
              maxPixels: 1e5
          });
          
          print('Mean Radiance - SubUrban 2:', meanSubUrban2);
          
          print('Radiance Statistics - SubUrban 2',RadianceStatsSubUrban2);
      
     //creating our third  suburban study zone
      
      var suburban3 = ee.Geometry.Rectangle([
        78.25, 17.43,
        78.27, 17.45
        ]);
        
        // display the zone on the map 
        Map.addLayer(
          suburban3,
          {color: 'DeepPink'},
          'Suburban 3');
          //calculate mean radiance for suburban 3
          var meanSubUrban3 = nightLights.reduceRegion({
            reducer: ee.Reducer.mean(),
            geometry: suburban3,
            scale: 464,
            maxPixels: 1e5
          });
          // calculating min max and median for suburban 3
          var RadianceStatsSubUrban3 = nightLights.reduceRegion({
            
            reducer: ee.Reducer.minMax()
            .combine({
              reducer2: ee.Reducer.median(),
              sharedInputs: true}),
              geometry: suburban3,
              scale: 464,
              maxPixels: 1e5
          });
          
          print('Mean Radiance - SubUrban 3:', meanSubUrban3);
          
          print('Radiance Statistics - SubUrban 3',RadianceStatsSubUrban3);
      
     //creating our First periurban study zone
      
      var periurban1 = ee.Geometry.Rectangle([
        78.40, 17.25,
        78.42, 17.27
        ]);
        
        // display the zone on the map 
        Map.addLayer(
          periurban1,
          {color: 'gold'},
          'Periurban 1');
          //calculate mean radiance for Periurban 1
          var meanPeriUrban1 = nightLights.reduceRegion({
            reducer: ee.Reducer.mean(),
            geometry: periurban1,
            scale: 464,
            maxPixels: 1e5
          });
          // calculating min max and median for Periurban 1
          var RadianceStatsPeriUrban1 = nightLights.reduceRegion({
            
            reducer: ee.Reducer.minMax()
            .combine({
              reducer2: ee.Reducer.median(),
              sharedInputs: true}),
              geometry: periurban1,
              scale: 464,
              maxPixels: 1e5
          });
          
          print('Mean Radiance - PeriUrban 1:', meanPeriUrban1);
          
          print('Radiance Statistics - PeriUrban 1',RadianceStatsPeriUrban1);
          
     //creating our Second periurban study zone
      
      var periurban2 = ee.Geometry.Rectangle([
        78.55, 17.25,
        78.57, 17.27
        ]);
        
        // display the zone on the map 
        Map.addLayer(
          periurban2,
          {color: 'FF7F50'},
          'Periurban 2');
          //calculate mean radiance for Periurban 2
          var meanPeriUrban2 = nightLights.reduceRegion({
            reducer: ee.Reducer.mean(),
            geometry: periurban2,
            scale: 464,
            maxPixels: 1e5
          });
          // calculating min max and median for Periurban 2
          var RadianceStatsPeriUrban2 = nightLights.reduceRegion({
            
            reducer: ee.Reducer.minMax()
            .combine({
              reducer2: ee.Reducer.median(),
              sharedInputs: true}),
              geometry: periurban2,
              scale: 464,
              maxPixels: 1e5
          });
          
          print('Mean Radiance - PeriUrban 2:', meanPeriUrban2);
          
          print('Radiance Statistics - PeriUrban 2',RadianceStatsPeriUrban2);
            
            
      //creating our Third periurban study zone
      
      var periurban3 = ee.Geometry.Rectangle([
        78.62, 17.38,
        78.64, 17.40
        ]);
        
        // display the zone on the map 
        Map.addLayer(
          periurban3,
          {color: '00FF00'},
          'Periurban 3')
          //calculate mean radiance for Periurban 3
          var meanPeriUrban3 = nightLights.reduceRegion({
            reducer: ee.Reducer.mean(),
            geometry: periurban3,
            scale: 464,
            maxPixels: 1e5
          });
          // calculating min max and median for Periurban 3
          var RadianceStatsPeriUrban3 = nightLights.reduceRegion({
            
            reducer: ee.Reducer.minMax()
            .combine({
              reducer2: ee.Reducer.median(),
              sharedInputs: true}),
              geometry: periurban3,
              scale: 464,
              maxPixels: 1e5
          });
          
          print('Mean Radiance - PeriUrban 3:', meanPeriUrban3);
          
          print('Radiance Statistics - PeriUrban 3',RadianceStatsPeriUrban3);
            
            
            
                 
      