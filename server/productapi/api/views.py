from django.shortcuts import render
from rest_framework.views import APIView
from . models import Product
from rest_framework.response import Response
from .serializers import ProductSerializers

# Create your views here.

class ProductAPIView(APIView):
    def get(self, request):
        products = Product.objects.all()
        serializer = ProductSerializers(products, many=True)
        return Response({"message": "all Product","data": serializer.data})
    
    def post(self,request):
        serializer = ProductSerializers(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Product created successfully","data": serializer.data})
        return Response({"message": "Product not created","data": serializer.errors})
    

class ProductDetailAPIView(APIView):
    def get(self,request,pk):
        product = Product.objects.get(id=pk)
        serializer = ProductSerializers(product)
        return Response({"message": "Product details","data": serializer.data})
    
    def put(self,request,pk):
        product = Product.objects.get(id=pk)
        serializer = ProductSerializers(product, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Product updated successfully","data": serializer.data})
        return Response({"message": "Product not updated","data": serializer.errors})
    
    def delete(self,request,pk):
        product = Product.objects.get(id=pk)
        product.delete()
        return Response({"message": "Product deleted successfully"})