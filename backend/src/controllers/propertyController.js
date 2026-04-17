import { asyncHandler } from "../utils/asyncHandler.js";
import { getProperties, getPropertyById } from "../services/dataverse/propertyService.js";

export const listProperties = asyncHandler(async (req, res) => {
  const properties = await getProperties({
    search: req.query.search,
    propertyType: req.query.propertyType,
    listingType: req.query.listingType,
    location: req.query.location,
    minPrice: req.query.minPrice,
    maxPrice: req.query.maxPrice
  });

  res.json({
    data: properties,
    meta: {
      count: properties.length
    }
  });
});

export const getPropertyDetails = asyncHandler(async (req, res) => {
  const property = await getPropertyById(req.params.id);

  res.json({
    data: property
  });
});
