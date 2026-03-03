curl --location "http://localhost:3000/api/analytics/cities" \
     --header "Content-Type: application/json" \
     --data '{"cities":["London","New York","Tokyo"]}'

curl --location "http://localhost:3000/api/analytics/city/London"

curl --location "http://localhost:3000/api/analytics/city/Tokyo"

curl --location "http://localhost:3000/api/analytics/city/Atlantis"